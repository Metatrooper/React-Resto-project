import { faHouse, faList, faPen, faPenToSquare, faSearch, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Menu() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="#home">Restro</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link ><Link to="/"><FontAwesomeIcon icon={faHouse} />Home</Link></Nav.Link>
                        <Nav.Link ><Link to="/list"><FontAwesomeIcon icon={faList} />Lists</Link></Nav.Link>
                        <Nav.Link ><Link to="/search"><FontAwesomeIcon icon={faSearch} />Search</Link></Nav.Link>
                        <Nav.Link ><Link to="/create"><FontAwesomeIcon icon={faPen} />Create</Link></Nav.Link>
                        <Nav.Link ><Link to="/update/:id"><FontAwesomeIcon icon={faPenToSquare} />Update</Link></Nav.Link>
                        {
                            localStorage.getItem('login')?<Nav.Link ><Link to="/logout"><FontAwesomeIcon icon={faUser} />Logout</Link></Nav.Link>:
                            <Nav.Link ><Link to="/login"><FontAwesomeIcon icon={faUser} />Login</Link></Nav.Link>
                        }
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}