// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{
    CustomMenuItem, Manager, SystemTray, SystemTrayEvent, SystemTrayMenu, SystemTrayMenuItem,
    GlobalShortcutManager,
};

fn main() {
    // System tray menu
    let quit = CustomMenuItem::new("quit".to_string(), "Quit Eureka");
    let show = CustomMenuItem::new("show".to_string(), "Show Eureka");
    let capture = CustomMenuItem::new("capture".to_string(), "Quick Capture");
    
    let tray_menu = SystemTrayMenu::new()
        .add_item(capture)
        .add_native_item(SystemTrayMenuItem::Separator)
        .add_item(show)
        .add_item(quit);

    let system_tray = SystemTray::new().with_menu(tray_menu);

    tauri::Builder::default()
        .system_tray(system_tray)
        .on_system_tray_event(|app, event| match event {
            SystemTrayEvent::LeftClick {
                position: _,
                size: _,
                ..
            } => {
                let window = app.get_window("main").unwrap();
                window.show().unwrap();
                window.set_focus().unwrap();
            }
            SystemTrayEvent::MenuItemClick { id, .. } => match id.as_str() {
                "quit" => {
                    std::process::exit(0);
                }
                "show" => {
                    let window = app.get_window("main").unwrap();
                    window.show().unwrap();
                    window.set_focus().unwrap();
                }
                "capture" => {
                    let window = app.get_window("main").unwrap();
                    window.show().unwrap();
                    window.set_focus().unwrap();
                    window.eval("showCapturePage()").unwrap();
                }
                _ => {}
            },
            _ => {}
        })
        .setup(|app| {
            // Register global shortcut: Cmd/Ctrl + Shift + E
            let handle = app.handle();
            let mut shortcut_manager = handle.global_shortcut_manager();
            
            shortcut_manager
                .register("CmdOrCtrl+Shift+E", move || {
                    let window = handle.get_window("main").unwrap();
                    window.show().unwrap();
                    window.set_focus().unwrap();
                    window.eval("showCapturePage()").unwrap();
                })
                .unwrap();

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
