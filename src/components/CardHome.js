import react, { useEffect, useState } from "react"
import { Col, Container, Row } from "react-bootstrap"
import CardSidebar from "./CardSidebar"
import Cards from "./Cards"
import { useDispatch, useSelector } from "react-redux"
import { ApiCall } from "./helpingMethod"
import { cardData } from "./redux/action"
import { Backdrop, CircularProgress, Pagination, Stack } from "@mui/material"
import CardDesign from "./redux/CardDesign"


const CardHome = () => {

    const [cards, setCards] = useState([])
    const [cardsData, setCardsData] = useState([])
    const [openBackDrop, setOpenBackDrop] = useState(false);


    const cardsPerPage = 5;
    const [currentPage, setCurrentPage] = useState(1);
    const indexOfLastCard = currentPage * cardsPerPage;
    const indexOfFirstCard = indexOfLastCard - cardsPerPage;
    const currentCards = cards?.slice(indexOfFirstCard, indexOfLastCard);
    const [cardDesign, setCardDesign] = useState(true)




    const totalPages = Math.ceil(cards?.length / cardsPerPage);
    const handleNextPage = () => {


        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }

    };

    const handleDeleteCard = (id) => {
        setCards(cards.filter((card) => card.id !== id));
    };




    const dispatch = useDispatch()
    const { cardDataArray } = useSelector((state) => state.mainReducer)



    useEffect(() => {
        setOpenBackDrop(true)

        dispatch(cardData())
        setCards(cardDataArray)

        setOpenBackDrop(false)
    }, [])





    console.log("cardDataArray-----", cardDataArray);







    // console.log("cards", cardsData)
    console.log("currentCards", currentCards)



    return (
        <>

            <div>
                <Backdrop
                    sx={{ color: 'black', zIndex: (theme) => theme.zIndex.drawer + 1 }}
                    open={openBackDrop}
                // onClick={handleClose}
                >
                    <CircularProgress color="inherit" />
                </Backdrop>
            </div>
            <Container className="mt-4 main-container">
                <Row>
                    <Col xs={12} md={6} lg={4}>
                        <CardSidebar setCardDesign={setCardDesign} />
                    </Col>
                    <Col xs={12} md={6} lg={8}>

                        {/* {cardDesign === true ? currentCards &&
                            currentCards.map((data) => (
                                <Cards key={data.id} handleDeleteCard={handleDeleteCard} data={data} />
                            )) : currentCards &&
                        currentCards.map((data) => (
                            <CardDesign key={data.id} handleDeleteCard={handleDeleteCard} data={data} />
                        ))
                        } */}

                        {
                            cardDataArray.map((data) => (
                            <CardDesign key={data.id} handleDeleteCard={handleDeleteCard} data={data} />
                        ))
                        }
                        <Container>
                            <Row className="text-center mt-3">

                                <Col xs={10} className="mx-auto">
                                    <Stack alignItems={"center"} spacing={2}>
                                        <Pagination onClick={handleNextPage} count={10} />
                                    </Stack>
                                </Col>
                            </Row>
                        </Container>

                    </Col>
                </Row>


            </Container>

        </>
    )
}
export default CardHome



















