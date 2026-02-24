const checkOwnership = (Model, userIdField) => {
    return async (req, res, next) => {
        try {
            const resource = await Model.findById(req.params.id);
            if (!resource) {
                return res.status(404).json({ message: "Resource not found" });
            }

            if (resource[userIdField].toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: "You do not have permission to perform this action" });
            }

            req.resource = resource;
            next();
        } catch (err) {
            console.error("Ownership check error:", err);
            res.status(500).json({ message: "Internal Server Error" });
        }
    };
};

module.exports = checkOwnership;
