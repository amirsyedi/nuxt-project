export const useEvents = () => {
  const toApiEvent = (data) => ({
    title: data.title,
    start_date: data.startDate ?? data.start_date,
    end_date: data.endDate ?? data.end_date,
    is_full_day: data.fullDay ?? data.is_full_day ?? data.full_day,
    start_time: data.startTime ?? data.start_time ?? null,
    end_time: data.endTime ?? data.end_time ?? null,
    color: data.color
  });

  const getEvents = async () => {
    try {
      const response = await fetch('/api/events');
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || `Unable to load events (${response.status}).`);
      }
      return result;
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  const getEventById = async (id) => {
    try {
      const response = await fetch(`/api/events/${id}`);
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || `Unable to load event (${response.status}).`);
      }
      return result;
    } catch (error) {
      console.error('Error fetching event by ID:', error);
      throw error;
    }
  }

  const createEvent = async (data) => {
    try {
      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(toApiEvent(data))
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || `Unable to create event (${response.status}).`);
      }
    } catch (error) {
      console.error('Error creating event:', error);
      throw error;
    }
  }

  const updateEvent = async (id, data) => {
    try {
      const response = await fetch(`/api/events/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(toApiEvent(data))
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || `Unable to update event (${response.status}).`);
      }
    } catch (error) {
      console.error('Error updating event:', error);
      throw error;
    }
  }

  return {
    createEvent,
    getEvents,
    updateEvent,
    getEventById
  }
}