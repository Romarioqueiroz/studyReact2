import StyledButton from "./Button.styles";
interface ButtonProps {
  color?: "primary" | "secondary" | "success" | "danger";
}
const Button = ({ color = "primary" }: ButtonProps) => {
  return <StyledButton color={color}>Enviar</StyledButton>;
};

export default Button;
