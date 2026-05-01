const getMissingFields = (body, fields) => {
  return fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || value === '';
  });
};

const sendValidationError = (res, fields) => {
  return res.status(400).json({
    error: 'Erro de validacao',
    message: 'Campos obrigatorios ausentes',
    fields,
  });
};

module.exports = {
  getMissingFields,
  sendValidationError,
};
