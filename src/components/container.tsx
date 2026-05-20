import React from "react";

const Container = (props: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {props.children}
    </div>
  );
};

export default Container;
