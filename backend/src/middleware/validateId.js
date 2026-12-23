// A MongoDB id is always 24 hexadecimal characters.
export function validateId(req, res, next) {
  if (!/^[0-9a-fA-F]{24}$/.test(req.params.id)) {
    return res.status(400).json({ message: "Invalid transaction id" });
  }
  next();
}
