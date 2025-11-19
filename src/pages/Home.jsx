import Carousel from 'react-bootstrap/Carousel';
 import ban11 from "../Images/ban11.jpg";
import ban4 from "../Images/ban4.jpg";
import ban33 from "../Images/ban33.jpg";


import { Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import top1 from "../Images/top1.jpg";
import top2 from "../Images/top2.jpg";
import top3 from "../Images/top3.jpg";

import { useState,useEffect} from 'react';
import axios from 'axios';


const Home = () => {

  const [mydata,setmydata]=useState([])

  const loadData=async()=>{
        let api="http://localhost:3000/products";
    const response=await axios.get(api);
    console.log(response.data)
    setmydata(response.data);
  }

  useEffect(()=>{
    loadData();
  }, [])

  const ans= mydata.map((key)=>{
    return(
      
      

      <>
      {/* <div id='card2'>

       <div id='carditems2'>
      <div id='topCloths2'> */}
      
        
 <Card key={key.id} style={{ width: '18rem'  }}>
      <Card.Img variant="top" src={key.image}  height="200" />
      <Card.Body>
        <Card.Title style={{}}>{key.brand}</Card.Title>
        <Card.Text>
         {key.name}
           <br />
           <span style={{color:"red"}}>Category : {key.category}</span> 
           <br />
           <span style={{color:"navy" , fontWeight:"bold"}}>Price : {key.price}</span> 
        </Card.Text>
        <Button variant="primary">Add To Cart</Button>
      </Card.Body>
    </Card>

    {/* </div>
    </div>
      
</div> */}
      </>
    )
  })


  return (
        <>
            <Carousel>
                <Carousel.Item>
                    <img src={ban11} alt="Banner 1" style={{ width: "100%", height: "500px", objectFit: "cover" }} />
                    <Carousel.Caption>
                        {/* <h3>First slide label</h3>
                        <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p> */}
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={ban4} alt="Banner 2" style={{ width: "100%", height: "500px", objectFit: "cover" }} />
                    <Carousel.Caption>
                        {/* <h3>Second slide label</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p> */}
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={ban33} alt="Banner 3" style={{ width: "100%", height: "500px", objectFit: "cover" }} />
                    <Carousel.Caption>
                        {/* <h3>Third slide label</h3>
                        <p>
                            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
                        </p> */}
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>


            {/* section 2 images setion */}
           

<div id='card'>
    
    <div className='ourtopfont'>
            <h1> Out Top Collections</h1>
             
            </div>

            <div id='carditems'>

    <div id='topCloths'>
      
        
 <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={top1}  height="300" />
      <Card.Body>
        <Card.Title>Adidas</Card.Title>
        <Card.Text>
        Air 1
        </Card.Text>
        <Button variant="primary">Add to Cart</Button>
      </Card.Body>
    </Card>

    </div>

    <div id='topCloths'>
      
        
 <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={top2}  height="300" />
      <Card.Body>
        <Card.Title>Nike</Card.Title>
        <Card.Text>
          Jordan 1
        </Card.Text>
        <Button variant="primary">Add to Cart</Button>
      </Card.Body>
    </Card>

    </div>


    <div id='topCloths'>
      
        
 <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={top3}  height="300" />
      <Card.Body>
        <Card.Title>Adidas</Card.Title>
        <Card.Text>
          Air2
        </Card.Text>
        <Button variant="primary">Add to Cart</Button>
      </Card.Body>
    </Card>
<br /><br />
           

         
    </div>
    </div>
</div>

<div className='ourtopfont1'>
            <h2 id='trend'> Trending This Week</h2>
             
            </div>

<div id='topwacthes' style={{width:"", margin:"auto", marginTop:"1rem"}}>
        {ans}
        </div>


        </>
    );
}
export default Home;