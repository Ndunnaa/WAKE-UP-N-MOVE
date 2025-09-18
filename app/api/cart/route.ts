import { NextResponse } from "next/server"

// In a real app, this would be stored in a database with user sessions
let cart: any[] = []

export async function GET() {
  return NextResponse.json(cart)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { productId, quantity = 1, name, price, type, details, image } = body

    const existingItem = cart.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({
        id: cart.length + 1,
        productId,
        name,
        price,
        quantity,
        type: type || "product",
        image,
        details,
        addedAt: new Date().toISOString(),
      })
    }

    // Send email notification for booking items
    if (type === "service" || type === "program") {
      await sendEmailNotification({
        productId,
        name,
        price,
        quantity,
        type,
        details,
      })
    }

    return NextResponse.json({
      success: true,
      cart,
      message: "Item added to cart",
    })
  } catch (error) {
    console.error("Cart API Error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Failed to add item to cart",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: Request) {
  try {
    const { productId, quantity } = await request.json()

    const itemIndex = cart.findIndex((item) => item.productId === productId)
    if (itemIndex !== -1) {
      cart[itemIndex].quantity = quantity
    }

    return NextResponse.json({
      success: true,
      cart,
      message: "Cart updated",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to update cart",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: Request) {
  try {
    const { productId } = await request.json()

    cart = cart.filter((item) => item.productId !== productId)

    return NextResponse.json({
      success: true,
      cart,
      message: "Item removed from cart",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to remove item from cart",
      },
      { status: 500 },
    )
  }
}

async function sendEmailNotification(item: any) {
  try {
    // In a real application, you would use a service like SendGrid, Nodemailer, or similar
    const emailData = {
      to: "kwesi@wunmfitness.com", // Kwesi's email
      subject: `New ${item.type} added to cart - ${item.name}`,
      html: generateEmailTemplate(item),
    }

    // Simulate email sending (replace with actual email service)
    console.log("Email notification sent:", emailData)

    // You could also send to the user if you have their email
    // This would typically come from the booking form or user session
  } catch (error) {
    console.error("Failed to send email notification:", error)
  }
}

function generateEmailTemplate(item: any) {
  const formatPrice = (price: number) => `ZMW ${price.toLocaleString()}`

  let detailsHtml = ""
  if (item.details) {
    detailsHtml = `
      <div style="margin: 20px 0; padding: 15px; background-color: #f8f9fa; border-radius: 8px;">
        <h3 style="color: #dc2626; margin: 0 0 10px 0;">Booking Details:</h3>
        ${item.details.duration ? `<p><strong>Duration:</strong> ${item.details.duration}</p>` : ""}
        ${item.details.trainer ? `<p><strong>Trainer:</strong> ${item.details.trainer}</p>` : ""}
        ${
          item.details.date && item.details.time
            ? `<p><strong>Scheduled:</strong> ${item.details.date} at ${item.details.time}</p>`
            : ""
        }
        ${
          item.details.features
            ? `
          <div>
            <strong>Includes:</strong>
            <ul style="margin: 5px 0;">
              ${item.details.features.map((feature: string) => `<li>${feature}</li>`).join("")}
            </ul>
          </div>
        `
            : ""
        }
      </div>
    `
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Cart Item - WUNM Fitness</title>
    </head>
    <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background-color: #000; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">WUNM FITNESS</h1>
        <p style="margin: 5px 0 0 0; opacity: 0.9;">New Item Added to Cart</p>
      </div>
      
      <div style="background-color: white; padding: 30px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
        <h2 style="color: #dc2626; margin: 0 0 20px 0;">Cart Item Details</h2>
        
        <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; border-left: 4px solid #dc2626;">
          <h3 style="margin: 0 0 10px 0; color: #dc2626;">${item.name}</h3>
          <p style="margin: 0 0 10px 0; font-size: 18px; font-weight: bold;">${formatPrice(item.price)}</p>
          <p style="margin: 0; color: #666;">
            <span style="background-color: ${item.type === "service" ? "#dbeafe" : "#dcfce7"}; color: ${
              item.type === "service" ? "#1e40af" : "#166534"
            }; padding: 4px 8px; border-radius: 12px; font-size: 12px; text-transform: uppercase;">
              ${item.type}
            </span>
          </p>
        </div>
        
        ${detailsHtml}
        
        <div style="margin: 30px 0; padding: 20px; background-color: #f3f4f6; border-radius: 8px;">
          <h3 style="margin: 0 0 15px 0; color: #374151;">Next Steps:</h3>
          <ul style="margin: 0; padding-left: 20px;">
            <li>Review the cart item details above</li>
            <li>Contact the client if needed for confirmation</li>
            <li>Prepare for the scheduled session/program</li>
            <li>Process payment when client checks out</li>
          </ul>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://wunmfitness.com/cart" 
             style="background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
            View Full Cart
          </a>
        </div>
        
        <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px; text-align: center; color: #6b7280; font-size: 14px;">
          <p>This email was sent automatically when an item was added to the cart through the booking system.</p>
          <p style="margin: 10px 0 0 0;">
            <strong>WUNM Fitness</strong><br>
            Wake Up and Move<br>
            Lusaka, Zambia
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}
