import { ApiCall } from "../helpingMethod"

const actionType = {
    getCard: "GET_CARD_DATA"
}


export const cardData = () => {

    return async dispatch => {

        try {
            const result = await ApiCall("posts");
            dispatch({
                type: actionType.getCard,
                payload: result
            })
        } catch (error) {
            console.log(error)
        }
    }


}