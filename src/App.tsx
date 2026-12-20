import { Component, type ReactNode } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import StatusScreen from "./components/StatusScreen";
import Home from "./pages/Home";
import Onboarding from "./pages/Onboarding";
import Chat from "./pages/Chat";
import Friends from "./pages/Friends";
import Saved from "./pages/Saved";
import NotFound from "./pages/NotFound";
import { About, Contact, Feedback, Guidelines, Privacy, Terms, Updates } from "./pages/Static";

class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col">
        <StatusScreen title="Something went wrong" message="An unexpected error occurred. Reloading usually fixes it." actions={<button className="btn-primary" onClick={() => location.assign("/")}>Reload</button>} />
      </div>
    );
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Chat is full-screen (no site header/footer) */}
        <Route path="/chat" element={<Chat />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/start" element={<Onboarding />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
