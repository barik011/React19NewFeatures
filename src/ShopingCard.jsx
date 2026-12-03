import { useState } from "react"

export const ShopingCard = () => {
    const [cardItem,setcardItem]=useState({
        reactCourse:0,
        vuwCourse:0
    })
    const price = {
        reactCourse:39.4,
        vuwCourse:49
    }
    const handleReactCourse=()=>{
        if(cardItem.reactCourse<=5){
            setcardItem({...cardItem, reactCourse:cardItem.reactCourse+1})
        }
        
    }
     const handleVuwCourse=()=>{
        setcardItem({...cardItem, vuwCourse:cardItem.vuwCourse+1})
    }
    
    return<>
    <ProductCard name="React Course" price={price.reactCourse} quantity={cardItem.reactCourse}  onAddItem={handleReactCourse} />
    <ProductCard name="Vuw Course" price={price.vuwCourse} quantity={cardItem.vuwCourse}  onAddItem={handleVuwCourse} />
    <CardSummery itemQuantity={cardItem}  price={price}/>
    </>
}

export const ProductCard=({name,price,quantity,onAddItem})=>{
    return<div>
        <h4>{name}</h4>
        <p>${price}</p>
        <p>Quantity: {quantity}</p>
        <button onClick={onAddItem}>Add to Card</button>
    </div>
}

export const CardSummery =({itemQuantity,price})=>{
    const totalQuantity = itemQuantity.reactCourse + itemQuantity.vuwCourse;
    const totalCost = itemQuantity.reactCourse*price.reactCourse + itemQuantity.vuwCourse*price.vuwCourse
    let offerMsg
    let discount
    let finalAMount
    if(totalCost>2000){
        discount = (totalCost*5)/100;
        finalAMount = totalCost-discount;
        offerMsg = "You get 5% off after 2000 amount of total cost"
    }
    return<div>
        <h4>Card Summery</h4>
        <p>Total Items: {totalQuantity}</p>
        <p>Total Price: ${totalCost.toFixed(2)}</p>
        <p>Discount:{totalCost>2000?discount.toFixed(2):0}</p>
        {totalCost>2000 && totalCost<2100 ?alert('you get 5% discountfrom total'):''}
        <p>Final Price:{totalCost>2000?finalAMount.toFixed(2):totalCost.toFixed(2)}</p>
        
    </div>
}