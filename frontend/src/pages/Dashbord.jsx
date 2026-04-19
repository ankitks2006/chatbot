import Nav from '../component/Nav'
import image1 from '../public1/2106.i201.007.F.m004.c9.call center technical support isometric.jpg'
import '../App.css';
function Dashbord(){
    return(
        <div>
            <div>{<Nav/>}</div>
             <h1 className='dashbord-h1'>welcome to  Dashbord</h1>
             <div className='dashbord-box'>
               
             <div className='dashbord-div0'>
                   <div className='dashbord-div1'>
                    <img src={image1} alt="" />
                    <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio ducimus quod sunt temporibus eaque, rerum nam cumque repudiandae magnam harum accusamus, culpa nobis officiis voluptas a. Nesciunt veritatis fugit quas!</h1>
                </div>
             </div>
                <div className='dashbord-div2'>
                    <img src={image1} alt="" />
                    <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio ducimus quod sunt temporibus eaque, rerum nam cumque repudiandae magnam harum accusamus, culpa nobis officiis voluptas a. Nesciunt veritatis fugit quas!</h1>
                </div>
                <div className='dashbord-div3'>
                    <img src={image1} alt="" />
                    <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio ducimus quod sunt temporibus eaque, rerum nam cumque repudiandae magnam harum accusamus, culpa nobis officiis voluptas a. Nesciunt veritatis fugit quas!</h1>
                </div>
             </div>
        </div>
    )
}
export default Dashbord