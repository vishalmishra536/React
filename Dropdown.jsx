function Dropdown() {
  return (
    <>
      <div className="container booking-box">
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label">Check In</label>
            <input type="date" className="form-control" />
          </div>

          <div className="col-md-3">
            <label className="form-label">Check Out</label>
            <input type="date" className="form-control" />
          </div>

          <div className="col-md-2">
            <label className="form-label">Adults</label>
            <select className="form-select">
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>3 Adults</option>
              <option>4 Adults</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label">Children</label>
            <select className="form-select">
              <option>0 Child</option>
              <option>1 Child</option>
              <option>2 Children</option>
              <option>3 Children</option>
            </select>
          </div>

          <div className="col-md-2">
            <label className="form-label">Room</label>
            <select className="form-select">
              <option>1 Room</option>
              <option>2 Rooms</option>
              <option>3 Rooms</option>
            </select>
          </div>

          <div className="col-12 text-center mt-3">
            <button className="btn Check-Availability px-5 text-white">
              Check Availability →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dropdown;
