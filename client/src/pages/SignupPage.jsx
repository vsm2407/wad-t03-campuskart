// CampusKart · supplied layout (Week 11). F2 · Cart & Checkout adds the logic.
// TODO (F2):
//  1. Keep name, email and password in useState (controlled inputs).
//  2. On submit: await api("/api/auth/signup", { method: "POST", body: { name, email, password } });
//  3. On success, go to the Login page. On error (e.g. 409 email already used), show error.message.

export default function SignupPage() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h1 className="h3 mb-3">Create an account</h1>
        <form>
          <div className="mb-3">
            <label className="form-label" htmlFor="name">Full name</label>
            <input className="form-control" id="name" type="text" placeholder="Meera" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input className="form-control" id="email" type="email" placeholder="meera@campuskart.test" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-control" id="password" type="password" />
            <div className="form-text">At least 8 characters, with a letter and a number</div>
          </div>
          <button className="btn btn-ck w-100" type="submit">Sign up</button>
        </form>
        {/* <div className="alert alert-danger mt-3">This email is already registered</div> */}
      </div>
    </div>
  );
}
