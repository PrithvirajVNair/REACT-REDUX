import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'

const Counter = () => {

    const {count} = useSelector(state=>state.counterReducer)
    const [amount,setAmount] = useState(0)
    const dispatch = useDispatch()

    const handleIncrementAmount = () => {
      if(amount){
        // dispatch
        dispatch(incrementByAmount(+amount))
      }
      else
        alert("Please Enter an Amount........!!!")
    }

  return (
    <div className='container'>
          <div className='d-flex flex-column justify-content-center align-items-center' style={{height:'100vh'}}>
            <h1 className='mb-5'>Counter App</h1>
            <div className='row'>
              <div className="col-4"></div>
              <div className="col-4 border w-100 p-5">
                  <h1 className='text-center' style={{fontSize:'100px'}}>{count}</h1>
                  <div className='row mt-5'>
                    <div className='col-12 col-md-4 d-flex justify-content-center mb-3'><button className='btn btn-warning' onClick={()=>dispatch(decrement())}>Decrement</button></div>
                    <div className='col-12 col-md-4 d-flex justify-content-center mb-3'><button className='btn btn-danger' onClick={()=>dispatch(reset())}>Reset</button></div>
                    <div className='col-12 col-md-4 d-flex justify-content-center mb-3'><button className='btn btn-success' onClick={()=>dispatch(increment())}>Increment</button></div>
                  </div>
                  <div className='d-flex justify-content-center align-items-center mt-5'>
                    <input onChange={e=>setAmount(e.target.value)} className='form-control me-3 h-25' type="text" placeholder="Enter The Amount to be Incremented..." />
                    <button onClick={handleIncrementAmount} className='btn btn-primary'>Increment by Amount</button>
                  </div>
              </div>
              <div className="col-4"></div>
            </div>
          </div>
        </div>
  )
}

export default Counter