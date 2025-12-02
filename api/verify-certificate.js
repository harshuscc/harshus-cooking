export default function handler(request, response) {
    // 1. Get the certificate code from the URL (e.g. /api/verify-certificate?code=HCCA-12345)
    const { code } = request.query;

    if (!code) {
        return response.status(400).json({ message: "Please provide a certificate code." });
    }

    // 2. Database Simulation (We will replace this with Vercel KV later)
    // This mimics the data structure described in Blueprint Source 53
    const mockDatabase = {
        "HCCA-12345": { 
            name: "AKSHATA DAPHAL", 
            class: "Maharashtrian Thali", 
            date: "2024-10-20" 
        },
        "HCCA-99887": { 
            name: "MARUTI DAPHAL", 
            class: "SAMOSA KACHORI", 
            date: "2024-11-15" 
        },
        "HCCA-55667": { 
            name: "Amit Verma", 
            class: "Punjabi Tadka", 
            date: "2024-09-05" 
        },
         "HCCA-12346": { 
            name: "Suraj Raju Rajput", 
            class: "FALOODA, SHAKES, ICE Creams, Tea, coffe", 
            date: "24-11-2025"

         },
        "HCCA-12348": { 
            name: "Abhinandan Navnath More", 
            class: "Pav Bhaji, Parathe", 
            date: "2-12-2025"
         }
    };

    // 3. Look up the code in our "database"
    const certificate = mockDatabase[code];

    // 4. Return the result
    if (certificate) {
        // Found! Return the student data [Source 53]
        return response.status(200).json(certificate);
    } else {
        // Not Found! Return error message [Source 54]
        return response.status(404).json({ message: "Invalid code. Certificate not found." });
    }

}





