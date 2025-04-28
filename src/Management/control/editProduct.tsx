import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { makeApiCall } from '../../makeApiCall.tsx';

export default function EditProduct() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [returnable, setReturnable] = useState(false);
  const [replaceable, setReplaceable] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [items, setItems] = useState<
    {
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
  const [categoriesArray, setCategoriesArray] = useState<string[]>([]);
  const [categories, setCategories] = useState([]);
  const [sizeDescription, setSizeDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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
      newItemSize.trim() !== '' &&
      newItemPrice > 0 &&
      newItemQuantity >= 0 &&
      newItemStoreName.trim() !== ''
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
      title: title,
      description: description,
      returnable: returnable,
      replaceable: replaceable,
      tags: tags,
      categories: categoriesArray,
      sizeDescription: sizeDescription,
    };

    try {
      await makeApiCall({
        method: 'PATCH',
        url: `/products/${productId}`,
        auth: true,
        data: phaseOneData,
      });

      await makeApiCall({
        method: 'PATCH',
        url: `/products/${productId}/items`,
        auth: true,
        data: { items },
      });

      window.alert(`Successfully updated ${title}`);
      navigate(`admin/addImage?id=${productId}?action=PATCH`);
    } catch (error) {
      console.error('Error updating product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!productId) {
      navigate(`/admin/${prevPage}`);
      return;
    }
    fetchProduct();
    fetchCategories();
  }, [productId]);

  return (
    <div className="p-1">
      <Link
        className=" bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover"
        to={`/admin/${prevPage}`}
      >
        Back
      </Link>
      <div className="flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-2/3 grid gap-4 text-l-secondary dark:text-d-secondary"
        >
          <h2 className="text-xl font-bold mb-4 text-l-primary dark:text-d-primary">
            Edit Product
          </h2>
          <label htmlFor="title" className="block text-sm font-medium">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Title"
          />

          {/* Description */}
          <label htmlFor="description" className="block text-sm font-medium">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Description"
          />

          {/* Size Description URL */}
          <label
            htmlFor="sizeDescription"
            className="block text-sm font-medium"
          >
            Size Description URL
          </label>
          <input
            type="text"
            id="sizeDescription"
            value={sizeDescription}
            onChange={e => setSizeDescription(e.target.value)}
            required
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter sizeDescription URL"
          />

          {/* Returnable */}
          <label className="block text-sm font-medium">Returnable</label>
          <div className="flex items-center gap-2">
            <label>
              <input
                type="radio"
                name="returnable"
                checked={returnable}
                onChange={() => setReturnable(true)}
              />{' '}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="returnable"
                checked={!returnable}
                onChange={() => setReturnable(false)}
              />{' '}
              No
            </label>
          </div>

          {/* Replaceable */}
          <label className="block text-sm font-medium">Replaceable</label>
          <div className="flex items-center gap-2">
            <label>
              <input
                type="radio"
                name="replaceable"
                checked={replaceable}
                onChange={() => setReplaceable(true)}
              />{' '}
              Yes
            </label>
            <label>
              <input
                type="radio"
                name="replaceable"
                checked={!replaceable}
                onChange={() => setReplaceable(false)}
              />{' '}
              No
            </label>
          </div>

          {/* Tags */}
          <label htmlFor="newTag" className="block text-sm font-medium">
            Add Tag
          </label>
          <input
            type="text"
            id="newTag"
            value={newTag}
            onChange={e => setNewTag(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Add Tag"
          />
          <button
            type="button"
            onClick={addTag}
            className="px-4 py-2 bg-l-btn text-l-btnText dark:bg-d-btn dark:text-d-btnText rounded-md"
          >
            Add Tag
          </button>
          <ul>
            {tags.map((tag, index) => (
              <li key={index} className="flex justify-between items-center">
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(index)}
                  className="text-red-600"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          {/* Items */}
          <label htmlFor="newItemSize" className="block text-sm font-medium">
            Item Size
          </label>
          <input
            type="text"
            id="newItemSize"
            value={newItemSize}
            onChange={e => setNewItemSize(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Size"
          />

          <label htmlFor="newItemPrice" className="block text-sm font-medium">
            Item Price
          </label>
          <input
            type="number"
            id="newItemPrice"
            value={newItemPrice}
            onChange={e => setNewItemPrice(parseFloat(e.target.value))}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Price"
          />

          <label
            htmlFor="newItemQuantity"
            className="block text-sm font-medium"
          >
            Item Quantity
          </label>
          <input
            type="number"
            id="newItemQuantity"
            value={newItemQuantity}
            onChange={e => setNewItemQuantity(parseInt(e.target.value))}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Quantity"
          />

          <label
            htmlFor="newItemStoreName"
            className="block text-sm font-medium"
          >
            Store Name
          </label>
          <input
            type="text"
            id="newItemStoreName"
            value={newItemStoreName}
            onChange={e => setNewItemStoreName(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Store Name"
          />

          <label htmlFor="newItemColor" className="block text-sm font-medium">
            Item Color (Optional)
          </label>
          <input
            type="text"
            id="newItemColor"
            value={newItemColor}
            onChange={e => setNewItemColor(e.target.value)}
            className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md"
            placeholder="Enter Color (Optional)"
          />

          <button
            type="button"
            onClick={addItem}
            className="px-4 py-2 bg-l-btn text-l-btnText dark:bg-d-btn dark:text-d-btnText rounded-md"
          >
            Add Item
          </button>

          <ul>
            {items.map((item, index) => (
              <li key={index} className="flex justify-between items-center">
                Size: {item.size}, Price: {item.price}, Color:{' '}
                {item.color || ''} | Store: {item.store[0].name}, Quantity:{' '}
                {item.store[0].quantity}
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-red-600 ml-4"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          {/* Categories */}
          <label
            htmlFor="categories"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Categories
          </label>
          <select
            id="categories"
            className={`bg - l - sbg dark:bg-d-sbg text-l-secondary dark:text-d-secondary px-4 py-2 my-2 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus`}
            multiple
            value={categoriesArray}
            onChange={e => {
              const selectedValues = Array.from(
                e.target.selectedOptions,
                option => option.value,
              );
              setCategoriesArray(prevState => {
                const updatedState = [...prevState];
                selectedValues.forEach(value => {
                  const index = updatedState.indexOf(value);
                  if (index > -1) {
                    updatedState.splice(index, 1);
                  } else {
                    updatedState.push(value);
                  }
                });
                return updatedState;
              });
            }}
          >
            {categories.map((category, index) => (
              <option value={category.name} key={index}>
                {category.name}
              </option>
            ))}
          </select>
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
