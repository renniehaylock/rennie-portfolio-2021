export function TopHeader({ children, size = 35 }) {
  return <p className="top-header">
    {children}
    <style jsx>{`
    .top-header {
      font-family: 'Crimson Pro', serif;
      color: #F8E71C;
      font-weight: 300;
      margin: 0;
      font-size: ${size}px;
      letter-spacing: -0.5px;
    }`}</style>
  </p>
}

export function Heading({ children, large, medium, small, color }) {
  return <p className="heading">
    {children}
    <style jsx>{`
    .heading {
      color: ${color || 'rgba(255,255,255,0.9)'};
      font-weight: 500;
      margin: 0;
      ${ large ? "font-family: 'Crimson Pro', serif; font-size: 24px; margin: 20px 0; font-weight: 300;" : ""}
      ${ medium ? "font-size: 18px; margin: 7px 0;" : ""}
      ${ small ? "font-size: 18px; margin: 5px 0;" : ""}
    }`}</style>
  </p>
}

export function Text({ children, large, medium, small, xsmall, color, serif }) {
  return <p className="text smthing">
    {children}
    <style jsx>{`
    .text {
      color: ${color || 'rgba(255,255,255,0.8)'};
      font-weight: 400;
      ${ serif ? "font-family: 'Crimson Pro', serif; font-weight: 300;" : ""}
      ${ large ? "font-size: 26px; margin: 10px 0; line-height: 36px;" : ""}
      ${ medium ? "font-size: 16px; margin: 7px 0; line-height: 23px;" : ""}
      ${ small ? "font-size: 16px; margin: 5px 0; line-height: 23px;" : ""}
      ${ xsmall ? "font-size: 14px; margin: 2px 0;" : ""}
    }
    .smthing > a {
      text-decoration: underline;
    }`}</style>
  </p>
}
