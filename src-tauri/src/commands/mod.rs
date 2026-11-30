#[tauri::command]
#[specta::specta]
pub fn ping() -> String {
    "pong".into()
}
