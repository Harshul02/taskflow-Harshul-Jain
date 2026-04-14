exports.getPagination = (req) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(parseInt(req.query.limit) || 10, 50); // max limit = 50
  const offset = (page - 1) * limit;

  return { page, limit, offset };
};

exports.formatPagination = ({ total, page, limit }) => {
  return {
    total,
    page,
    limit,
    total_pages: Math.ceil(total / limit),
  };
};