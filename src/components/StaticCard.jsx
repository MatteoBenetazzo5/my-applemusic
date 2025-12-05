function StaticCard(props) {
  const { label } = props

  return (
    <div className="static-card py-3 px-3 rounded mb-2 d-flex justify-content-between align-items-center ">
      <span>{label}</span>
      <i className="bi bi-chevron-right text-danger"></i>
    </div>
  )
}

export default StaticCard
