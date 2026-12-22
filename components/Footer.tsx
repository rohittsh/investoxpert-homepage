const year = new Date().getFullYear();

const columns = [
  { title: "Company", items: ["About us", "Careers", "Press", "Blog"] },
  { title: "Services", items: ["Mutual Funds", "Retirement", "Insurance", "Tax Planning"] },
  { title: "Support", items: ["Help Center", "Contact us", "FAQs", "Grievances"] },
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <span className="logo">InvestoXpert</span>
            <p>Smarter investing starts here. Expert guidance for every stage of your financial life.</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.items.map((item) => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <span>© {year} InvestoXpert. All rights reserved.</span>
          <span>Investments are subject to market risks. Read all scheme documents carefully.</span>
        </div>
      </div>
    </footer>
  );
}
