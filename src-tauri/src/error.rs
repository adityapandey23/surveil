use thiserror::Error;

#[derive(Debug, Error)]
pub enum AppError {
    #[error("Authentication error: {0}")]
    Auth(String),
    #[error("Not found: {0}")]
    NotFound(String),
    #[error("Throttled: {0}")]
    Throttled(String),
    #[error("AWS error ({service}): {message}")]
    Aws { service: String, message: String },
    #[error("Config error: {0}")]
    Config(String),
    #[error("Internal error: {0}")]
    Internal(String),
}

impl serde::Serialize for AppError {
    fn serialize<S: serde::Serializer>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        use serde::ser::SerializeMap;
        let kind = match self {
            Self::Auth(_) => "auth",
            Self::NotFound(_) => "not_found",
            Self::Throttled(_) => "throttled",
            Self::Aws { .. } => "aws",
            Self::Config(_) => "config",
            Self::Internal(_) => "internal",
        };
        let mut map = serializer.serialize_map(Some(2))?;
        map.serialize_entry("kind", kind)?;
        map.serialize_entry("message", &self.to_string())?;
        map.end()
    }
}
