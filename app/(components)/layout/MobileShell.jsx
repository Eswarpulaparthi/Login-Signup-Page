function MobileShell({ children }) {
  return (
    <div className="min-h-screen flex justify-center w-full max-w-[430px] mx-auto bg-white">
      {children}
    </div>
  );
}

export default MobileShell;
