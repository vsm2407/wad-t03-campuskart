// CampusKart · supplied layout (Week 11). F1 · Catalogue adds the logic.
// TODO (F1):
//  1. Keep email and password in useState (controlled inputs).
//  2. On submit: const reply = await api("/api/auth/login", { method: "POST", body: { email, password } });
//  3. login(reply) from useAuth(), then go to /products (or /admin/orders for the admin).
//  4. On error, show error.message in the red alert.

export default function LoginPage() {
  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <h1 className="h3 mb-3">Log in</h1>
        <form>
          <div className="mb-3">
            <label className="form-label" htmlFor="email">Email</label>
            <input className="form-control" id="email" type="email" placeholder="priya@campuskart.test" />
          </div>
          <div className="mb-3">
            <label className="form-label" htmlFor="password">Password</label>
            <input className="form-control" id="password" type="password" />
          </div>
          <button className="btn btn-ck w-100" type="submit">Log in</button>
        </form>
        {/* Show this only when there is an error: */}
        {/* <div className="alert alert-danger mt-3">Email or password is incorrect</div> */}
        <p className="mt-3">New here? Create an account</p>
      </div>
    </div>
  );
}
