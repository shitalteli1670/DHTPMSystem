
$reportContent = @"
{\rtf1\ansi\deff0
{\fonttbl{\f0 Arial;}}
{\colortbl;\red0\green0\blue0;\red0\green0\blue255;}
\viewkind4\uc1\pard\f0\fs32\b SmartHeat Project Report\b0\fs24\par
\par
\b Date:\b0 April 23, 2026\par
\par
\b 1. Executive Summary\b0\par
The 'SmartHeat' project is a full-stack application designed for managing and monitoring heat treatment processes. It provides a robust platform for tracking batches through various stages of production, ensuring data integrity and providing real-time insights into furnace utilization.\par
\par
\b 2. Technical Stack\b0\par
\b 2.1 Backend\b0\par
- Framework: Spring Boot 3.2\par
- Data Access: Spring Data JPA\par
- Database: MySQL / H2 (In-memory for development)\par
- Documentation: SpringDoc (OpenAPI/Swagger)\par
- Utilities: Lombok\par
\par
\b 2.2 Frontend\b0\par
- Library: React.js\par
- Styling: Tailwind CSS\par
- HTTP Client: Axios\par
- Build Tool: Vite\par
\par
\b 3. System Architecture\b0\par
The application follows a modern N-tier architectural pattern:\par
1. Presentation Layer: A responsive React-based dashboard.\par
2. API Layer: RESTful endpoints exposed via Spring MVC.\par
3. Service Layer: Encapsulates business logic and furnace utilization calculations.\par
4. Data Access Layer: JPA Repositories for database interaction.\par
\par
\b 4. Key Features\b0\par
- Batch Management: Create, update, and track status (PENDING, IN_PROGRESS, COMPLETED).\par
- Analytics Dashboard: Visualized statistics for total batches and furnace workload.\par
- Data Validation: Strict validation rules for batch numbers and status transitions.\par
- Automated Loading: Pre-populated sample data for testing and demonstration.\par
\par
\b 5. Project Structure\b0\par
The project is organized into two main directories: 'backend' containing the Java Spring Boot source code and 'frontend' containing the React application.\par
}
"@

$reportContent | Out-File -FilePath "SmartHeat_Project_Report.doc" -Encoding ascii
Write-Host "Report saved as SmartHeat_Project_Report.doc"
