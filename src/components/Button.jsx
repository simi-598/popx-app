const Button = ({ text, onClick, variant="primary"}) => {
  const common="w-full py-3 rounded-md font-semibold"
  const VARIANTS = {
    primary: "bg-primary text-white",
    secondary: "bg-[#6C25FF4B] text-black",
    danger: "bg-red-500 text-white",
  };
  
  return(
    <button
      onClick={onClick}
      className={`${common} ${VARIANTS[variant]}`}
    >
      {text}
    </button>
  )
    
  };
  
  export default Button;
  