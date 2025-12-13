import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  NavbarText,
} from 'reactstrap';
import { NavLink as RRNavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCart } from '../redux/Selectors';

function Example(args) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  const cart = useSelector(selectCart);

  const totalCartPrice = cart.reduce((acc, item) => {
    return acc + item.price;
  }, 0)

  return (
    <div>
      <Navbar expand="md" dark color="dark">
        <NavbarBrand href="/">Trading Shop</NavbarBrand>
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="me-auto" navbar>
            <NavItem>
              <NavLink tag={RRNavLink} to="/">Home</NavLink>
            </NavItem>
            <NavItem>
              <NavLink tag={RRNavLink} to="/shop">Shop</NavLink>
            </NavItem>
            <UncontrolledDropdown nav inNavbar>
              <DropdownToggle nav caret>
                My Cart ({cart.length})
              </DropdownToggle>
              <DropdownMenu right>
                {cart.map(item => {
                  return <DropdownItem key={Math.random()}>{item.title}</DropdownItem>
                })}
                <DropdownItem divider />
                <DropdownItem>Total Cart: ${totalCartPrice}</DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
          </Nav>
        </Collapse>
      </Navbar>
    </div>
  );
}

export default Example;