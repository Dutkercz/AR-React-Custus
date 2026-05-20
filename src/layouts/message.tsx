/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

const Message = ({ type, msg }: { type: string; msg: string }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!msg) {
      setVisible(false);
      return;
    }

    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [msg]);

  const statusClasses =
    type === "success"
      ? "bg-emerald-100 text-emerald-900"
      : "bg-rose-100 text-rose-900";

  return (
    <>
      {visible && (
        <div
          className={`mb-4 rounded-2xl border border-slate-200 px-4 py-3 text-sm shadow-sm ${statusClasses}`}
        >
          {msg}
        </div>
      )}
    </>
  );
}

export default Message;
