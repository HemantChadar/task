import { Avatar, Button } from "@mui/material";
import React, { useState } from "react";
import { ButtonGroup, Card, Col, Container, Form, Offcanvas, Row } from "react-bootstrap";
import { BsXLg } from "react-icons/bs";
import { BsCardHeading } from "react-icons/bs";
import { BsListUl } from "react-icons/bs";


const CardSidebar = ({ setCardDesign }) => {
    const [show, setShow] = useState(false);
    const [btnDesign, setBtnDesign] = useState("outlined")
    const [inputData, setInputData] = useState({
        name: "",
        last_name: "",
        address: "",
        country: "",
        email: "",
        phone: ""
    })

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const ChangeCard = (key, btn) => {
        setCardDesign(key)
        setBtnDesign(btn)
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setInputData({ ...inputData, [name]: value })
    }

    const handleSubmit = () => {

        localStorage.setItem("formData", inputData)





    }


    return (
        <>



            <Offcanvas show={show} onHide={handleClose} style={{ width: "800px", backgroundColor: "#ffffff" }}>
                <Offcanvas.Header closeButton>
                    {/* <Offcanvas.Title>Offcanvas</Offcanvas.Title> */}
                </Offcanvas.Header>
                <Offcanvas.Body className="" >
                    <Container >
                        <Row>
                            <Col >
                                <Container className="sidebar-container ">
                                    <Row>
                                        <Col className="px-5 mt-4">
                                            <Card className="side-bar-card p-2 ">
                                                <Container>
                                                    <Row>
                                                        <Col xs={5} sm={3} className="d-flex align-items-center">
                                                            <Avatar sx={{ width: 40, height: 40 }}>
                                                                {/* <BsXLg color="red" /> */}
                                                            </Avatar>
                                                        </Col>
                                                        <Col xs={7} sm={9}>
                                                            <div className="h4">Hii Render</div>
                                                            <div>Here Your News</div>
                                                        </Col>
                                                    </Row>
                                                </Container>
                                            </Card>
                                        </Col>
                                    </Row>


                                    <Row>
                                        <Col className="px-5">
                                            <Card className="side-bar-card p-2 mt-4">
                                                <Container>
                                                    <Row>
                                                        <Col className="text-center h3 fw-bold">
                                                            Have A FeedBack
                                                        </Col>
                                                    </Row>
                                                    <Row>
                                                        <Col className="text-center">
                                                            <Button onClick={handleClose} variant="contained">We're litsening</Button>
                                                        </Col>
                                                    </Row>
                                                </Container>
                                            </Card>
                                        </Col>

                                    </Row>

                                </Container>
                            </Col>
                            <Col>
                                <Container>
                                    <Row>
                                        <Col className="h3">Thank You so much for talking the time!</Col>
                                    </Row>
                                    <Row>
                                        <Col>Please provie the below details </Col>
                                    </Row>
                                    <Row>

                                        <Form >


                                            <Col className="mt-4" sm={12}>First Name</Col>
                                            <Col sm={12}><Form.Control type="text" onChange={handleChange} name="name" placeholder="name" /></Col>
                                            <Col className="mt-4" sm={12}>Last Name</Col>
                                            <Col sm={12}><Form.Control type="text" onChange={handleChange} name="last_name" placeholder="Last Name" /></Col>
                                            <Col className="mt-4" sm={12}>Address</Col>
                                            <Col sm={12}><Form.Control type="text" onChange={handleChange} name="address" as="textarea" rows={3} placeholder="Address" /></Col>
                                            <Col className="mt-4" sm={12}>Country</Col>
                                            <Col sm={12}><Form.Control type="text" onChange={handleChange} name="country" placeholder="Country" /></Col>
                                            <Col className="mt-4" sm={12}>Email</Col>
                                            <Col sm={12}><Form.Control type="text" onChange={handleChange} name="email" placeholder="Email" /></Col>

                                            <Col className="mt-4" sm={12}>Phone Number</Col>
                                            <Col sm={12}><Form.Control type="Number" onChange={handleChange} name="phone" placeholder="Phone Number" /></Col>

                                            <Col className="mt-4" sm={12}>
                                                <Button onClick={handleSubmit} variant="contained">Submit Feedback</Button>
                                            </Col>
                                        </Form>



                                    </Row>
                                </Container>
                            </Col>
                        </Row>
                    </Container>
                </Offcanvas.Body>
            </Offcanvas>

            <Container className="sidebar-container ">
                <Row>
                    <Col className="px-5 mt-4">
                        <Card className="side-bar-card p-2 ">
                            <Container>
                                <Row>
                                    <Col xs={5} sm={3} className="d-flex align-items-center">
                                        <Avatar sx={{ width: 40, height: 40 }}>
                                            {/* <BsXLg color="red" /> */}
                                        </Avatar>
                                    </Col>
                                    <Col xs={7} sm={9}>
                                        <div className="h4">sdgfgdf</div>
                                        <div>sdgfgdf</div>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col className="px-5">
                        <Card className="side-bar-card p-2 mt-4">
                            <Container>
                                <Row>
                                    <Col className="text-center h3 fw-bold">
                                        View Toggle
                                    </Col>
                                </Row>
                                <Row>
                                    <Col className="text-center">
                                        <ButtonGroup
                                            disableElevation
                                            variant="contained"
                                            aria-label="Disabled button group"
                                        >
                                            <Button onClick={() => ChangeCard(false, "outlined")} variant={btnDesign === "contained" ? "outlined" : "contained"}><BsCardHeading size={40} /></Button>
                                            <Button onClick={() => ChangeCard(true, "contained")} variant={btnDesign === "contained" ? "contained" : "outlined"}><BsListUl size={40} /></Button>
                                        </ButtonGroup>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>
                    </Col>
                </Row>


                <Row>
                    <Col className="px-5">
                        <Card className="side-bar-card p-2 mt-4">
                            <Container>
                                <Row>
                                    <Col className="text-center h3 fw-bold">
                                        Have A FeedBack
                                    </Col>
                                </Row>
                                <Row>
                                    <Col className="text-center">
                                        <Button onClick={handleShow} variant="contained">We're litsening</Button>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>
                    </Col>
                </Row>

            </Container>
        </>
    )
}
export default CardSidebar;