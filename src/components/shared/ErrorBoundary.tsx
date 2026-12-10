import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-[#151123] text-[#e7defa] flex items-center justify-center p-6"
        >
          <div className="candy-glass-card rounded-[2rem] p-8 max-w-md w-full text-center space-y-4">
            <h1 className="font-display text-2xl font-bold text-white">
              یه مشکل غیرمنتظره پیش اومد!
            </h1>
            <p className="text-sm text-[#cbc3d6] leading-relaxed">
              موقع باز کردن صفحه یه خطا رخ داد. صفحه رو دوباره باز کن تا همه‌چیز روبه‌راه بشه.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#7652D6] text-white text-sm font-semibold hover:bg-[#8462e0] transition-colors cursor-pointer"
            >
              تلاش دوباره
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
