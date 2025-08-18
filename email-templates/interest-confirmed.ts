export function generateFlightInterestEmail(firstName: string, lastName: string, email:string) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>October Flight Interest Confirmed</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #334155;">
    
    <!-- Email Container -->
    <div style="max-width: 600px; margin: 40px auto; background-color: #ffffff; border-radius: 12px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1); overflow: hidden;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%); padding: 40px 30px; text-align: center;">
            <div style="width: 60px; height: 60px; background-color: rgba(255, 255, 255, 0.2); border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(10px);">
                <div style="width: 30px; height: 30px; background-color: #ffffff; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                    <span style="color: #3b82f6; font-size: 18px; font-weight: bold;">✈</span>
                </div>
            </div>
            <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
                October Flight Interest Confirmed
            </h1>
            <div style="width: 80px; height: 3px; background-color: rgba(255, 255, 255, 0.3); margin: 20px auto 0; border-radius: 2px;"></div>
        </div>
        
        <!-- Content -->
        <div style="padding: 40px 30px;">
            
            <!-- Confirmation Badge -->
            <div style="text-align: center; margin-bottom: 30px;">
                <div style="display: inline-block; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; padding: 12px 24px; border-radius: 25px; font-weight: 600; font-size: 14px; letter-spacing: 0.5px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);">
                    ✓ CONFIRMATION RECEIVED
                </div>
            </div>
            
            <!-- Main Message -->
            <div style="background-color: #f8fafc; border-left: 4px solid #3b82f6; padding: 25px; border-radius: 8px; margin-bottom: 30px;">
                <p style="margin: 0; font-size: 16px; color: #475569; line-height: 1.7;">
                    <strong style="color: #1e293b;">${firstName} ${lastName}</strong> 
                    (<span style="color: #3b82f6; text-decoration: none;">${email}</span>) 
                    has confirmed interest in the October flight.
                </p>
            </div>
            
            <!-- Details Section -->
            <div style="background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%); padding: 25px; border-radius: 10px; margin-bottom: 30px;">
                <h3 style="margin: 0 0 15px 0; color: #1e293b; font-size: 18px; font-weight: 600;">
                    Contact Details
                </h3>
                <div >
                    <div style="min-width: 200px;">
                        <div style="font-weight: 600; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 5px;">
                            Full Name
                        </div>
                        <div style="color: #1e293b; font-size: 16px; font-weight: 500;">
                            ${firstName} ${lastName}
                        </div>
                    </div>
                    <div style="min-width: 200px; margin-top: 10px;">
                        <div style="font-weight: 600; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 5px;">
                            Email Address
                        </div>
                        <div style="color: #3b82f6; font-size: 16px; font-weight: 500;">
                            ${email}
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Next Steps -->
            <div style="border: 2px dashed #cbd5e1; padding: 25px; border-radius: 10px; text-align: center;">
                <div style="width: 40px; height: 40px; background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); border-radius: 50%; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center;">
                    <span style="color: #ffffff; font-size: 18px;">📋</span>
                </div>
                <h4 style="margin: 0 0 10px 0; color: #1e293b; font-size: 16px; font-weight: 600;">
                    Next Steps
                </h4>
                <p style="margin: 0; color: #64748b; font-size: 14px; line-height: 1.6;">
                   Save customer details for follow up on flight scheduling
                </p>
            </div>
            
        </div>
        
        <!-- Footer -->
        <div style="background-color: #f8fafc; padding: 25px 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0; color: #64748b; font-size: 12px; line-height: 1.5;">
                This is an automated confirmation message.<br>
                Generated on ${new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })}
            </p>
        </div>
        
    </div>
    
</body>
</html>
  `.trim();
}