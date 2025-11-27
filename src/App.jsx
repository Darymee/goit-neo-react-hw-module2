import { useEffect, useMemo, useState } from "react";
import Description from "./components/Description/Description.jsx";
import Options from "./components/Options/Options.jsx";
import Feedback from "./components/Feedback/Feedback.jsx";
import Notification from "./components/Notification/Notification.jsx";

const LS_KEY = "sip-happens-feedback";

const INITIAL_FEEDBACK = Object.freeze({
  good: 0,
  neutral: 0,
  bad: 0,
});

function normalizeStoredFeedback(value) {
  if (!value || typeof value !== "object") return null;

  const good = Number(value.good);
  const neutral = Number(value.neutral);
  const bad = Number(value.bad);

  const isValid =
    Number.isFinite(good) &&
    Number.isFinite(neutral) &&
    Number.isFinite(bad) &&
    good >= 0 &&
    neutral >= 0 &&
    bad >= 0;

  if (!isValid) return null;

  return {
    good: Math.trunc(good),
    neutral: Math.trunc(neutral),
    bad: Math.trunc(bad),
  };
}

export default function App() {
  const [feedback, setFeedback] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (!raw) return { ...INITIAL_FEEDBACK };
      const parsed = JSON.parse(raw);
      return normalizeStoredFeedback(parsed) ?? { ...INITIAL_FEEDBACK };
    } catch {
      return { ...INITIAL_FEEDBACK };
    }
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(feedback));
  }, [feedback]);

  const { good, neutral, bad } = feedback;

  const totalFeedback = useMemo(() => good + neutral + bad, [good, neutral, bad]);

  const positiveFeedback = useMemo(() => {
    if (totalFeedback === 0) return 0;
    return Math.round((good / totalFeedback) * 100);
  }, [good, totalFeedback]);

  const updateFeedback = (feedbackType) => {
    setFeedback((prev) => ({
      ...prev,
      [feedbackType]: prev[feedbackType] + 1,
    }));
  };

  const resetFeedback = () => {
    setFeedback({ ...INITIAL_FEEDBACK });
  };

  return (
    <div className="page">
      <div className="container">
        <Description
          title="Sip Happens Café"
          text="Please leave your feedback about our service by selecting one of the options below."
        />

        <section className="card">
          <h2 className="h2">Feedback</h2>
          <Options
            options={Object.keys(INITIAL_FEEDBACK)}
            onLeaveFeedback={updateFeedback}
            totalFeedback={totalFeedback}
            onReset={resetFeedback}
          />
        </section>

        <section className="card">
          <h2 className="h2">Statistics</h2>
          {totalFeedback > 0 ? (
            <Feedback
              good={good}
              neutral={neutral}
              bad={bad}
              total={totalFeedback}
              positive={positiveFeedback}
            />
          ) : (
            <Notification message="No feedback yet" />
          )}
        </section>
      </div>
    </div>
  );
}
