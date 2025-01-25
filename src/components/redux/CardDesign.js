
import { Avatar } from "@mui/material";
import React, { useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { BsXLg } from "react-icons/bs";


const CardDesign = ({ data, handleDeleteCard }) => {



    return (
        <>
            <Container className="mt-3">
                <Row>
                    <Col >
                        <Card className="main-card p-3">
                            <Container>
                                <Row>
                                    <Col className=" text-end ms-auto">
                                     
                                        <span className="p-2" style={{ background: "gray", cursor: "pointer",borderRadius:"50%" }} onClick={() => handleDeleteCard(data.id)}> <BsXLg color="red" /></span>

                                    </Col>
                                </Row>
                                <Row>

                                    <Col xs={12}>
                                        <div className="fw-bold">{data.title}</div>
                                        <div>  {data.title.length > 10 ? ` ${data.title.slice(0, 10)}... ` : data.title}</div>
                                        <div className="date-text">Mon, 21 Des 2020 14:57 GTM</div>
                                    </Col>
                                    <Col xs={12} className="d-flex align-items-center">
                                        <Avatar sx={{ width: "100%", height: "100%" }} />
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



export default CardDesign;








