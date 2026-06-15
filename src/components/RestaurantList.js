import { faPenToSquare, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react"
import { Button, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Menu from "./Menu";

export default function RestaurantList() {
    const [list, setlist] = useState([])
    const url = 'http://localhost:3000/restaurant';
    const navigate = useNavigate();
    useEffect(() => {
        getrestaurantdata()
    }, [])
    const getrestaurantdata = async () => {
        let res = await fetch(url);
        res = await res.json();
        setlist(res)
        console.log(list)
    }
    const rerouteToUpdate = (id) => {
        navigate('/update/' + id)
    }
    const deletedata = async (id) => {
        let newurl = url + '/' + id;
        let res = await fetch(newurl, { method: 'Delete' });
        if (res.ok) {
            getrestaurantdata(); // reload data from API
        }
    }
    return (
        <>  
        <Menu/>
            <div>
                <h2>Restaurant list</h2>
                {
                    list ? <div>
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Registry id</th>
                                    <th>Name</th>
                                    <th>Address</th>
                                    <th>Rating</th>
                                    <th>Email</th>
                                    <th><FontAwesomeIcon icon={faPenToSquare} color="green" /> Edit</th>
                                    <th><FontAwesomeIcon icon={faTrash} color="red" /> Delete</th>
                                </tr>
                            </thead>
                            {
                                list.map((resto) => (
                                    <tbody key={resto.id} >
                                        <tr>
                                            <td>{resto.id}</td>
                                            <td>{resto.name}</td>
                                            <td>{resto.address}</td>
                                            <td>{resto.rating}</td>
                                            <td>{resto.email}</td>
                                            <td><Button variant="primary" onClick={() => rerouteToUpdate(resto.id)}>Edit</Button></td>
                                            <td><Button onClick={() => deletedata(resto.id)} variant="danger" >Delete</Button></td>
                                        </tr>
                                    </tbody>
                                ))
                            }
                        </Table>
                    </div> : <h2>Loading ...</h2>
                }
            </div>
        </>
    )
}