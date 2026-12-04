import { useReducer } from "react"

const initialState = {
    items: [],
    totalAmount: 0,
    totalItems: 0,
};
const reducer = (state, action) => {
    debugger;
    switch (action.type) {
        case "ADD_ITEM": {
            const exitItemIndex = state.items.findIndex(
                (item) => item.id == action.payload.in
            );
            let updatedItem;
            if (exitItemIndex >= 0) {
                updatedItem = [...state.items];
                updatedItem[exitItemIndex] = 
                { ...updatedItem[exitItemIndex], quantity: updatedItem[exitItemIndex].quantity + 1 };
            }
            else {
                updatedItem = [
                    ...state.items , 
                    {
                    ...action.payload,
                    quantity: 1,},
                ];
            }
            return {
                ...state,
                items: updatedItem,
                totalAmount: updatedItem.reduce((total, item) => total + item.price * item.quantity,0),
                totalItems: updatedItem.reduce((total, item) => total + item.quantity,0),
            }
        }
        default: return state;
    }
};
export const ShopingCardWithReducer = () => {
    const [state, dispatch] = useReducer(reducer, initialState)
    const products = [
        { id: 1, name: "Labtop", price: 500 },
        { id: 2, name: "Tablet", price: 400 },
        { id: 3, name: "Mobile", price: 200 },
        
    ]
    return <div>
        <h2>Products List</h2>
        {
            products.map((product) => {
                return <div key={product.id}>
                    <p>{product.name} - ${product.price}</p>
                    <button 
                    onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}>Add to Card</button>
                </div>
            })
        }
        <div>
            <h2>Shoping Cart</h2>
            {state.items.length === 0 ?
                (
                    <p>You cart is empty</p>
                ) : (
                    <div>
                        {state.items.map((item) => {
                            return <div key={item.id}>
                                        <div>{item.name} - ${item.price} x {item.quantity}</div>
                                  </div>
                        })}
                    </div>
                )}
            <h4>Total Item: {state.totalItems}</h4>
            <h4>Total Amount: {state.totalAmount}</h4>
        </div>
    </div>
}