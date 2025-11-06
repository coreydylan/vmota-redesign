#!/bin/bash

echo "🎨 VMOTA Museum Website"
echo "========================"
echo ""

# Function to display menu
show_menu() {
    echo "Choose an option:"
    echo "1) Start development server (http://localhost:3000)"
    echo "2) Build for production"
    echo "3) Start production server"
    echo "4) Install dependencies"
    echo "5) Exit"
    echo ""
}

# Main loop
while true; do
    show_menu
    read -p "Enter your choice [1-5]: " choice

    case $choice in
        1)
            echo "Starting development server..."
            npm run dev
            ;;
        2)
            echo "Building for production..."
            npm run build
            echo "Build complete! Ready for deployment."
            ;;
        3)
            echo "Starting production server..."
            npm run start
            ;;
        4)
            echo "Installing dependencies..."
            npm install
            echo "Dependencies installed!"
            ;;
        5)
            echo "Goodbye!"
            exit 0
            ;;
        *)
            echo "Invalid option. Please try again."
            ;;
    esac

    echo ""
    echo "Press any key to continue..."
    read -n 1
    clear
done