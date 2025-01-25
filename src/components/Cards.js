import { Avatar } from "@mui/material";
import React, { useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { BsXLg } from "react-icons/bs";


const Cards = ({ data, handleDeleteCard }) => {


    return (
        <>
            <Container className="mt-3">
                <Row>
                    <Col xs={10}>
                        <Card className="main-card p-3">
                            <Container>
                                <Row>
                                    <Col xs={6} sm={4} md={3} lg={2} className="d-flex align-items-center">
                                        <Avatar sx={{ width: 60, height: 60 }} />
                                    </Col>
                                    <Col xs={6} sm={8} md={9} lg={10}>
                                        <div className="fw-bold">{data.title}</div>
                                        <div>  {data.title.length > 10 ? ` ${data.title.slice(0, 10)}... ` : data.title}</div>
                                        <div className="date-text">Mon, 21 Des 2020 14:57 GTM</div>
                                    </Col>
                                </Row>
                            </Container>
                        </Card>
                    </Col>
                    <Col xs={2} className="d-flex align-items-center">
                        <Avatar onClick={() => handleDeleteCard(data.id)} sx={{ bgcolor: "#ffffff", width: 40, height: 40,cursor:"pointer" }}>
                            <BsXLg color="red" />
                        </Avatar>
                    </Col>
                </Row>
            </Container>



        </>
    )
}



export default Cards;








