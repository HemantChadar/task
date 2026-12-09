import { ApiCall } from "../helpingMethod"

const actionType = {
    getCard: "GET_CARD_DATA"
}


export const cardData = () => {

    return async dispatch => {

        try {
            const result = await ApiCall("posts");
            console.log("result----",result);
            dispatch({
                type: actionType.getCard,
                payload: result
            })
        } catch (error) {
            console.log(error)
        }
    }


}