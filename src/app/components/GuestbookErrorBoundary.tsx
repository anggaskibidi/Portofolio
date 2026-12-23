import {Component, type ErrorInfo, type ReactNode} from 'react';

interface GuestbookErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle: string;
  fallbackText: string;
  retryLabel: string;
}

interface GuestbookErrorBoundaryState {
  hasError: boolean;
}

export class GuestbookErrorBoundary extends Component<
  GuestbookErrorBoundaryProps,
  GuestbookErrorBoundaryState
> {
  state: GuestbookErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): GuestbookErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Guestbook render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="wrap gb-section" id="guestbook">
          <div className="gb-error-card" role="alert">
            <h3>{this.props.fallbackTitle}</h3>
            <p>{this.props.fallbackText}</p>
            <button
              type="button"
              className="btn o"
              onClick={() => this.setState({hasError: false})}
            >
              {this.props.retryLabel}
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
