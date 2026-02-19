const Input = ({ label, type = "text", placeholder="" ,value,  onChange, required=false,error="",name}) => (
    <div className="relative mb-4">
      <label className="absolute  -top-2 left-3 bg-white text-sm text-primary mb-1 px-1">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-borderGray rounded-md text-sm focus:outline-none focus:border-primary"
      />
      <span className="text-xs text-red-500">{error}</span>
    </div>
  );
  
  export default Input;
  