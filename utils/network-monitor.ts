import {
  test,
  type BrowserContext,
  type ConsoleMessage,
  type Request,
  type Response,
  type TestInfo,
  type WebError,
} from '@playwright/test';
import {
  CANCELLED_REQUEST_PATTERN,
  CRITICAL_FIRST_PARTY_HOSTS,
  CRITICAL_RESOURCE_TYPES,
  NON_CRITICAL_PATH_PREFIXES,
} from '../constants/hosts';

export interface NetworkFailure {
  /** Origin and path only. Query strings and fragments are dropped because they can carry tokens. */
  readonly url: string;
  readonly resourceType: string;
  readonly reason: string;
  readonly step: string;
}

export interface PageDiagnostic {
  readonly message: string;
  readonly step: string;
}

/**
 * Records failed first-party requests, uncaught page errors and console errors per test. It reads URL,
 * resource type, status, failure text and error messages only: headers, cookies and bodies are never
 * read, stored or attached.
 */
export class NetworkMonitor {
  private currentStep = 'page load';
  private readonly criticalHosts: ReadonlySet<string>;
  private readonly failureLog: NetworkFailure[] = [];
  private readonly cancelledLog: NetworkFailure[] = [];
  private readonly pageErrorLog: PageDiagnostic[] = [];
  private readonly consoleErrorLog: PageDiagnostic[] = [];

  private readonly onRequestFailed = (request: Request): void => {
    const reason = request.failure()?.errorText ?? 'unknown failure';
    this.record(request.url(), request.resourceType(), reason, CANCELLED_REQUEST_PATTERN.test(reason));
  };

  private readonly onResponse = (response: Response): void => {
    if (response.status() >= 400) {
      const request = response.request();
      this.record(request.url(), request.resourceType(), `HTTP ${response.status()}`, false);
    }
  };

  private readonly onWebError = (webError: WebError): void => {
    this.pageErrorLog.push({ message: webError.error().message.slice(0, 300), step: this.currentStep });
  };

  private readonly onConsole = (message: ConsoleMessage): void => {
    if (message.type() === 'error') {
      this.consoleErrorLog.push({ message: message.text().slice(0, 300), step: this.currentStep });
    }
  };

  constructor(
    private readonly context: BrowserContext,
    extraCriticalHosts: readonly string[] = [],
  ) {
    this.criticalHosts = new Set([...CRITICAL_FIRST_PARTY_HOSTS, ...extraCriticalHosts]);
    context.on('requestfailed', this.onRequestFailed);
    context.on('response', this.onResponse);
    context.on('weberror', this.onWebError);
    context.on('console', this.onConsole);
  }

  /** Runs a business step and tags every failure observed during it with the step title. */
  async step<T>(title: string, body: () => Promise<T>): Promise<T> {
    return test.step(title, async () => {
      this.currentStep = title;
      return body();
    });
  }

  get criticalFailures(): readonly NetworkFailure[] {
    return this.failureLog;
  }

  get cancelledRequests(): readonly NetworkFailure[] {
    return this.cancelledLog;
  }

  /** Uncaught exceptions in the page. Asserted by tests that require an error-free page. */
  get pageErrors(): readonly PageDiagnostic[] {
    return this.pageErrorLog;
  }

  get consoleErrors(): readonly PageDiagnostic[] {
    return this.consoleErrorLog;
  }

  async attachReport(testInfo: TestInfo): Promise<void> {
    const report = {
      criticalFailures: this.failureLog,
      cancelledRequests: this.cancelledLog,
      pageErrors: this.pageErrorLog,
      consoleErrors: this.consoleErrorLog,
    };
    await testInfo.attach('first-party-network-and-console.json', {
      body: JSON.stringify(report, null, 2),
      contentType: 'application/json',
    });
  }

  dispose(): void {
    this.context.off('requestfailed', this.onRequestFailed);
    this.context.off('response', this.onResponse);
    this.context.off('weberror', this.onWebError);
    this.context.off('console', this.onConsole);
  }


  private record(rawUrl: string, resourceType: string, reason: string, cancelled: boolean): void {
    if (!CRITICAL_RESOURCE_TYPES.includes(resourceType)) {
      return;
    }
    const url = new URL(rawUrl);
    if (!this.criticalHosts.has(url.host)) {
      return;
    }
    if (NON_CRITICAL_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix))) {
      return;
    }
    const failure: NetworkFailure = {
      url: `${url.origin}${url.pathname}`,
      resourceType,
      reason,
      step: this.currentStep,
    };
    (cancelled ? this.cancelledLog : this.failureLog).push(failure);
  }
}
