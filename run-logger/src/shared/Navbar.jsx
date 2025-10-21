import { NavLink } from "react-router-dom";
import styled from "styled-components";
import logo from "../assets/logo.png"

//styled components
const StyledNavLink = styled(NavLink)`
  font-size: 24px;
 text-decoration: none;   
  color: black;
  font-weight: bold;

  &.active {
    color: #2563eb; /highlight active link 
  }
`
const Logo = styled.img`
  height: 70px;       
  margin-right: 2rem;
  
`;

export default function Navbar() {

  return (
    <nav>
      <StyledNavLink to="/">
        <Logo src = {logo} alt="Runner Logo"></Logo>
      </StyledNavLink>
      <StyledNavLink to="/">Home</StyledNavLink>{" | "}
      <StyledNavLink to="/runs">Runs</StyledNavLink>{" | "}
      <StyledNavLink to="/about">About</StyledNavLink>
    </nav>
  );
}