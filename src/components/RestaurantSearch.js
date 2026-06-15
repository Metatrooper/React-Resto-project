import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Card } from "react-bootstrap";
import Menu from "./Menu";

export default function RestaurantSearch() {
    const [list, setlist] = useState([])
    const [datafound, setdatafound] = useState()
    const url = 'http://localhost:3000/restaurant';

    const search = async (key) => {
        let res = await fetch(url + '?q=' + key)
        res = await res.json();
        setlist(res)
        if (res != null) {
            setdatafound(true)
        }
    }
    return (
        <>
        <Menu/>
            <div className="center-div">
                <h2>Search Restaurants</h2>
                <span><FontAwesomeIcon icon={faSearch} color="green" size="2x" /></span>
                <input className="inputbox" type='text' placeholder="Search..." onChange={(event) => search(event.target.value)} />
                {
                    datafound ?
                        list.map((resto) => (
                            <Card key={resto.id} className="restaurant-card">
                                <Card.Body className="card-body">
                                    <Card.Title><p>Restaurant id:{resto.id}</p></Card.Title>
                                    <Card.Subtitle ><b style={{color:'darkviolet'}}>{resto.name}</b></Card.Subtitle >
                                    <Card.Text>
                                        <b>Address:{resto.address}</b><br/>
                                        <b>Rating:{resto.rating}</b><br/>
                                        <b>Email:{resto.email}</b><br/>
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        )) : <h2>No data Found</h2>
                }
            </div>
        </>
    )
}