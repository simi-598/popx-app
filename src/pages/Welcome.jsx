import { useNavigate } from "react-router-dom";
import Button from "../components/Button"

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-shell mb-2 items-end">
      <div className="w-[360px] p-6">
        <h1 className="text-2xl font-bold mb-2">Welcome to PopX</h1>
        <p className="text-textGray mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <Button text="Create Account" onClick={() => navigate("/register")} />
          <div className="m-2"></div>
        <Button
          text="Already Registered? Login"
          onClick={() => navigate("/login")}
          variant="secondary"
        
        />
          
       
      </div>
    </div>
  );
};

export default Welcome;
