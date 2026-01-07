package main

import (
	"log"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

// Model Member (Sesuai Database)
type Member struct {
	ID       string  `gorm:"type:uuid;primaryKey" json:"id"`
	Username string  `json:"username"`
	Role     string  `json:"role"`
	Balance  float64 `json:"balance"`
}

var DB *gorm.DB

func main() {
	// 1. Setup Database
	godotenv.Load()
	dsn := os.Getenv("DATABASE_URL")

	// Config untuk Transaction Pooler (Port 6543)
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{
		PrepareStmt: false, // WAJIB FALSE
	})

	if err != nil {
		log.Fatal("❌ Gagal Konek:", err)
	}
	DB = db
	log.Println("✅ Backend siap di Port 8080")

	// 2. Setup Router
	r := gin.Default()

	// Endpoint: Ambil semua member
	r.GET("/members", func(c *gin.Context) {
		var members []Member
		result := DB.Find(&members)

		if result.Error != nil {
			c.JSON(500, gin.H{"error": "Gagal ambil data"})
			return
		}

		c.JSON(http.StatusOK, gin.H{
			"status": "success",
			"data":   members,
		})
	})

	r.Run(":8080")
}
