import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { makeApiCall } from '../../makeApiCall.tsx';

export default function EditProduct() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [returnable, setReturnable] = useState(false);
  const [replaceable, setReplaceable] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const [categoriesArray, setCategoriesArray] = useState<string[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    [],
  );

  const [sizeDescription, setSizeDescription] = useState('');

  const [items, setItems] = useState<
    {
      id?: string;
      size: string;
      price: number;
      color?: string;
      store: {
        name: string;
        quantity: number;
      }[];
    }[]
  >([]);

  const [newItemSize, setNewItemSize] = useState('');
  const [newItemPrice, setNewItemPrice] = useState<number>(0);
  const [newItemQuantity, setNewItemQuantity] = useState<number>(0);
  const [newItemColor, setNewItemColor] = useState('');
  const [newItemStoreName, setNewItemStoreName] = useState('');

  const prevPage = 'products';

  const fetchProduct = async () => {
    try {
      const res = await makeApiCall({
        method: 'GET',
        url: `/products/${productId}`,
        auth: true,
      });

      setTitle(res.title || '');
      setDescription(res.description || '');
      setReturnable(res.returnable || false);
      setReplaceable(res.replaceable || false);
      setTags(res.tags || []);
      setCategoriesArray(res.categories || []);
      setSizeDescription(res.sizeDescription || '');
      setItems(res.items || []);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await makeApiCall({
        method: 'GET',
        url: '/categories',
        auth: true,
      });
      setCategories(res.sort((a, b) => a.name.localeCompare(b.name)) || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleCategoryChange = (categoryId: string) => {
    if (categoriesArray.includes(categoryId)) {
      setCategoriesArray(categoriesArray.filter(cat => cat !== categoryId));
    } else {
      setCategoriesArray([...categoriesArray, categoryId]);
    }
  };

  const addTag = () => {
    if (newTag.trim() !== '') {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (index: number) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  const addItem = () => {
    if (
      newItemSize.trim() &&
      newItemPrice > 0 &&
      newItemQuantity > 0 &&
      newItemStoreName.trim()
    ) {
      const newItem = {
        size: newItemSize.trim(),
        price: newItemPrice,
        color: newItemColor.trim() || undefined,
        store: [
          {
            name: newItemStoreName.trim(),
            quantity: newItemQuantity,
          },
        ],
      };

      setItems([...items, newItem]);

      setNewItemSize('');
      setNewItemPrice(0);
      setNewItemQuantity(0);
      setNewItemColor('');
      setNewItemStoreName('');
    }
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const phaseOneData = {
      title,
      description,
      returnable,
      replaceable,
      tags,
      categories: categoriesArray,
      sizeDescription,
    };

    try {
      // Update product details
      await makeApiCall({
        method: 'PATCH',
        url: `/products/${productId}`,
        auth: true,
        data: phaseOneData,
      });

      // Update product items
      await makeApiCall({
        method: 'PATCH',
        url: `/products/${productId}/items`,
        auth: true,
        data: { items },
      });

      window.alert(`Successfully updated ${title}`);
      navigate(`/adminPanel/${prevPage}`);
    } catch (error) {
      console.error('Error updating product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!productId) {
      navigate(`/adminPanel/${prevPage}`);
      return;
    }

    fetchProduct();
    fetchCategories();
  }, [productId]);

  return (
    <div className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <button className="bg-l-btn hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover rounded-md p-2">
          <Link
            to={`/adminPanel/${prevPage}`}
            className="text-l-btnText dark:text-d-btnText"
          >
            Back
          </Link>
        </button>
      </div>

      <div className="flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-2/3 grid gap-4 text-l-secondary dark:text-d-secondary"
        >
          <h2 className="text-xl font-bold mb-4 text-l-primary dark:text-d-primary">
            Edit Product
          </h2>

          {/* Title */}
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            required
          />

          {/* Description */}
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            required
          />

          {/* Size Description URL */}
          <label htmlFor="sizeDescription">Size Description URL</label>
          <input
            id="sizeDescription"
            type="text"
            value={sizeDescription}
            onChange={e => setSizeDescription(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            required
          />

          {/* Returnable */}
          <label>Returnable</label>
          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                checked={returnable}
                onChange={() => setReturnable(true)}
              />{' '}
              Yes
            </label>
            <label>
              <input
                type="radio"
                checked={!returnable}
                onChange={() => setReturnable(false)}
              />{' '}
              No
            </label>
          </div>

          {/* Replaceable */}
          <label>Replaceable</label>
          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                checked={replaceable}
                onChange={() => setReplaceable(true)}
              />{' '}
              Yes
            </label>
            <label>
              <input
                type="radio"
                checked={!replaceable}
                onChange={() => setReplaceable(false)}
              />{' '}
              No
            </label>
          </div>

          {/* Tags */}
          <label>Tags</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={e => setNewTag(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
              placeholder="New Tag"
            />
            <button
              type="button"
              onClick={addTag}
              className="bg-l-btn hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover px-4 py-2 text-l-btnText dark:text-d-btnText rounded-md"
            >
              Add
            </button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <li
                key={index}
                className="flex items-center bg-l-sbg dark:bg-d-sbg px-2 py-1 rounded-md"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(index)}
                  className="ml-2 text-error"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          {/* Categories */}
          <label>Categories</label>
          <div className="grid grid-cols-2 gap-2">
            {categories.map(cat => (
              <label key={cat.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={categoriesArray.includes(cat.id)}
                  onChange={() => handleCategoryChange(cat.id)}
                />
                {cat.name}
              </label>
            ))}
          </div>

          {/* Items */}
          <h3 className="text-lg font-bold mt-4">Items</h3>

          <div className="grid gap-2">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-l-sbg dark:bg-d-sbg px-4 py-2 rounded-md"
              >
                <span>
                  Size: {item.size} | Price: {item.price} | Color:{' '}
                  {item.color || 'N/A'} | Store: {item.store[0]?.name} | Qty:{' '}
                  {item.store[0]?.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-error ml-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Add New Item */}
          <div className="grid gap-2 border-t pt-4">
            <h4 className="font-bold">Add New Item</h4>

            <input
              type="text"
              placeholder="Size"
              value={newItemSize}
              onChange={e => setNewItemSize(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            />

            <input
              type="number"
              placeholder="Price"
              value={newItemPrice}
              onChange={e => setNewItemPrice(parseFloat(e.target.value))}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            />

            <input
              type="text"
              placeholder="Color (optional)"
              value={newItemColor}
              onChange={e => setNewItemColor(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            />

            <input
              type="text"
              placeholder="Store Name"
              value={newItemStoreName}
              onChange={e => setNewItemStoreName(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            />

            <input
              type="number"
              placeholder="Quantity"
              value={newItemQuantity}
              onChange={e => setNewItemQuantity(parseInt(e.target.value))}
              className="bg-l-sbg dark:bg-d-sbg px-4 py-2 border rounded-md"
            />

            <button
              type="button"
              onClick={addItem}
              className="bg-l-btn hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover px-4 py-2 text-l-btnText dark:text-d-btnText rounded-md"
            >
              Add Item
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="bg-l-btn hover:bg-l-btnHover dark:bg-d-btn dark:hover:bg-d-btnHover px-4 py-2 text-l-btnText dark:text-d-btnText rounded-md mt-4"
          >
            {isLoading ? 'Updating...' : 'Update Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
