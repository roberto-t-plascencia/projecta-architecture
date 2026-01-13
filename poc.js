
import axios from 'axios';

const MASTER_API_TOKEN = '64e40206d5b6ee456121dc8d059c42a4b2d66028'; // Master API token (users)
const DESK_API_TOKEN = '4ded096ebd228007ca6e491c161cf869822b7d82';   // Desk API token (tickets)
const APP_ID = 'AB62D611-6DE8-42B9-AE51-BE6B1B3DBDD4';
const CUSTOMER_ID = 'test_user_1';
const AGENT_ID = 'sendbird_desk_agent_id_e5303c5e-1642-44cf-97d9-34a78768bba5';

const createUser = async () => {
  try {
    const response = await axios.post(
      `https://api-${APP_ID}.sendbird.com/v3/users`,
      {
        user_id: CUSTOMER_ID,
        nickname: 'Test User',
        profile_url: 'https://alpha-hub.ai/logo.svg'
      },
      {
        headers: {
          'Api-Token': MASTER_API_TOKEN,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('User created:', response.data);
  } catch (err) {
    if (err.response?.data?.code === 400202) {
      console.log(` User ${CUSTOMER_ID} already exists. Skipping creation.`);
    } else {
      console.error('User creation error:', err.response?.data || err.message);
    }
  }
};

const createTicket = async () => {
  try {
    const response = await axios.post(
      `https://api-${APP_ID}.sendbird.com/v1/desk/tickets`,
      {
        title: 'POC Test Ticket',
        description: 'Ticket created via local POC',
        customer_id: CUSTOMER_ID,          // Use "customer_id", not "user_id"
        assigned_agent_id: AGENT_ID
      },
      {
        headers: {
          'Api-Token': DESK_API_TOKEN,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('Ticket created:', response.data);
  } catch (err) {
    console.error('Ticket creation error:', err.response?.data || err.message);
  }
};

const runPOC = async () => {
  await createUser();
  await createTicket();
};

runPOC();
