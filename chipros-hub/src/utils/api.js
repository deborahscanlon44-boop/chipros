// Mock API functions - replace with real API calls
export const api = {
  getPhones: async () => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          // Phone data
        ]);
      }, 500);
    });
  },
  
  getPhoneById: async (id) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          name: "iPhone 14 Pro",
          // ... other data
        });
      }, 500);
    });
  },
  
  createListing: async (data) => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  }
};