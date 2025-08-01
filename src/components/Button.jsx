function Button({ children, onClick, disabled, variant = "primary" }) {
  const baseClasses = "flex items-center justify-center px-4 py-2.5 rounded-xl gap-2 text-sm font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50";
  
  const variants = {
    primary: "bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-600 hover:to-cyan-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
    secondary: "bg-white border-2 border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-600 shadow-md hover:shadow-lg",
    danger: "bg-gradient-to-r from-red-500 to-pink-500 text-white hover:from-red-600 hover:to-pink-600 shadow-lg hover:shadow-xl"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
