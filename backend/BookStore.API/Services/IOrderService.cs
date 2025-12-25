using BookStore.API.DTOs;

namespace BookStore.API.Services;

public interface IOrderService
{
    Task<OrderDto> CreateOrderAsync(int userId, CreateOrderDto createOrderDto);
    Task<IEnumerable<OrderDto>> GetUserOrdersAsync(int userId);
    Task<IEnumerable<OrderDto>> GetAllOrdersAsync();
    Task<OrderDto?> GetOrderByIdAsync(int orderId, int userId);
}
