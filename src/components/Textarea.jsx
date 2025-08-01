function Textarea({ value, onChange, disabled, placeholder, onFocus }) {
  return (
    <textarea
      className="w-full resize-none p-4 border-2 border-gray-200 rounded-2xl my-3 text-sm outline-none font-normal bg-white/80 backdrop-blur-sm transition-all duration-200 focus:border-purple-300 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:text-gray-500 min-h-[80px] placeholder-gray-400"
      maxLength={1001}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      onFocus={onFocus}
    ></textarea>
  );
}

export default Textarea;
