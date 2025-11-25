import "bootstrap/dist/css/bootstrap.min.css";


const FormSignIn = () => {
     return(
    <div className="d-flex flex-column align-center justify-center min-h-screen bg-gray-900 text-white">
      <form className="d-flex flex-column bg-gray-800 p-5 rounded-lg shadow-lg">
        <h2 className="mb-4 text-center">Sign In</h2>
        <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" placeholder="Enter email" />
        </div>
        <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" placeholder="Password" />
        </div>
        <button type="submit" className="btn btn-primary mt-3">Sign In</button>
      </form>
    </div>
     )
}  

export default FormSignIn;


