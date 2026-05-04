
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$doc = $word.Documents.Add()
$selection = $word.Selection

# Title
$selection.Style = "Title"
$selection.TypeText("SmartHeat Project Report")
$selection.TypeParagraph()

# Date
$selection.Style = "Subtitle"
$selection.TypeText("Date: April 23, 2026")
$selection.TypeParagraph()
$selection.TypeParagraph()

# Introduction
$selection.Style = "Heading 1"
$selection.TypeText("1. Executive Summary")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("The 'SmartHeat' project is a full-stack application designed for managing and monitoring heat treatment processes. It provides a robust platform for tracking batches through various stages of production, ensuring data integrity and providing real-time insights into furnace utilization.")
$selection.TypeParagraph()
$selection.TypeParagraph()

# Tech Stack
$selection.Style = "Heading 1"
$selection.TypeText("2. Technical Stack")
$selection.TypeParagraph()

$selection.Style = "Heading 2"
$selection.TypeText("2.1 Backend")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("- Framework: Spring Boot 3.2")
$selection.TypeParagraph()
$selection.TypeText("- Data Access: Spring Data JPA")
$selection.TypeParagraph()
$selection.TypeText("- Database: MySQL / H2 (In-memory for development)")
$selection.TypeParagraph()
$selection.TypeText("- Documentation: SpringDoc (OpenAPI/Swagger)")
$selection.TypeParagraph()
$selection.TypeText("- Utilities: Lombok")
$selection.TypeParagraph()

$selection.Style = "Heading 2"
$selection.TypeText("2.2 Frontend")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("- Library: React.js")
$selection.TypeParagraph()
$selection.TypeText("- Styling: Tailwind CSS")
$selection.TypeParagraph()
$selection.TypeText("- HTTP Client: Axios")
$selection.TypeParagraph()
$selection.TypeText("- Build Tool: Vite")
$selection.TypeParagraph()
$selection.TypeParagraph()

# Architecture
$selection.Style = "Heading 1"
$selection.TypeText("3. System Architecture")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("The application follows a modern N-tier architectural pattern:")
$selection.TypeParagraph()
$selection.TypeText("1. Presentation Layer: A responsive React-based dashboard.")
$selection.TypeParagraph()
$selection.TypeText("2. API Layer: RESTful endpoints exposed via Spring MVC.")
$selection.TypeParagraph()
$selection.TypeText("3. Service Layer: Encapsulates business logic and furnace utilization calculations.")
$selection.TypeParagraph()
$selection.TypeText("4. Data Access Layer: JPA Repositories for database interaction.")
$selection.TypeParagraph()
$selection.TypeParagraph()

# Key Features
$selection.Style = "Heading 1"
$selection.TypeText("4. Key Features")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("- Batch Management: Create, update, and track status (PENDING, IN_PROGRESS, COMPLETED).")
$selection.TypeParagraph()
$selection.TypeText("- Analytics Dashboard: Visualized statistics for total batches and furnace workload.")
$selection.TypeParagraph()
$selection.TypeText("- Data Validation: Strict validation rules for batch numbers and status transitions.")
$selection.TypeParagraph()
$selection.TypeText("- Automated Loading: Pre-populated sample data for testing and demonstration.")
$selection.TypeParagraph()
$selection.TypeParagraph()

# File Structure
$selection.Style = "Heading 1"
$selection.TypeText("5. Project Structure")
$selection.TypeParagraph()
$selection.Style = "Normal"
$selection.TypeText("The project is organized into two main directories: 'backend' containing the Java Spring Boot source code and 'frontend' containing the React application.")
$selection.TypeParagraph()

# Save and Close
$filePath = Join-Path (Get-Location) "SmartHeat_Project_Report.docx"
$doc.SaveAs([ref]$filePath)
$doc.Close()
$word.Quit()

Write-Host "Report saved to: $filePath"
