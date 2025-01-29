import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { makeApiCall } from '../../makeApiCall.tsx';
import React, { useEffect, useState } from 'react';

export default function AddRemove() {
  const [searchParams] = useSearchParams();
  const [categoryName, setCategoryName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [returnable, setReturnable] = useState(false);
  const [replaceable, setReplaceable] = useState(false);
  const [tags, setTags] = useState([]);
  const [newTag, setNewTag] = useState('');
  const [items, setItems] = useState<
    { size: string; price: number; quantity: number; color?: string }[]
  >([]);
  const [newItemSize, setNewItemSize] = useState('');
  const [newItemPrice, setNewItemPrice] = useState<number>(0);
  const [newItemQuantity, setNewItemQuantity] = useState<number>(0);
  const [newItemColor, setNewItemColor] = useState('');
  const [categoriesArray, setCategoriesArray] = useState([]);
  const [categories, setCategories] = useState([]);
  const [storeName, setStoreName] = useState('');
  const [sizeDescription, setSizeDescription] = useState('');
  const action = searchParams.get('action');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const prevPage = action === 'addCategory' ? 'categories' : 'products';
  const showAlert = name => {
    window.alert(`Successfully added ${name}!`);
  };
  const handleSubmitCategory = e => {
    setIsLoading(true);
    e.preventDefault();
    const fetchCategories = async () => {
      try {
        await makeApiCall({
          method: 'POST',
          url: '/categories',
          auth: true,
          data: { name: categoryName },
        });
        showAlert(categoryName);
        setIsLoading(false);
        navigate(`/adminPanel/${prevPage}`);
      } catch (error) {
        console.error('Error adding category:', error);
        setIsLoading(false);
      }
    };
    fetchCategories();
  };
  const handleSubmitProduct = e => {
    e.preventDefault();
    setIsLoading(true);
    const data = {
      title: title,
      description: description,
      returnable: returnable,
      replaceable: replaceable,
      tags: tags,
      items: items,
      categories: categoriesArray,
      storeName: storeName,
      sizeDescription: sizeDescription,
    };
    console.log(data);
    const fetchProducts = async () => {
      try {
        await makeApiCall({
          method: 'POST',
          url: '/products',
          auth: true,
          data,
        }).then(res => {
          showAlert(title);
          setIsLoading(false);
          navigate(`/adminPanel/addImage?id=${res.id}`);
        });
      } catch (error) {
        console.error('Error adding product:', error);
        setIsLoading(false);
      }
    };
    fetchProducts();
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
  const removeTag = index => {
    setTags(tags.filter((_, i) => i !== index));
  };
  const addItem = () => {
    if (newItemSize.trim() !== '' && newItemPrice > 0 && newItemQuantity > 0) {
      const newItem = {
        size: newItemSize.trim(),
        price: newItemPrice,
        quantity: newItemQuantity,
        color: newItemColor.trim() || undefined,
      };
      setItems([...items, newItem]);
      setNewItemSize('');
      setNewItemPrice(0);
      setNewItemQuantity(0);
      setNewItemColor('');
    }
  };
  const removeItem = index => {
    setItems(items.filter((_, i) => i !== index));
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div>
      <div className={`flex items-center gap-2`}>
        <button
          className={`bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover`}
        >
          <Link to={`/adminPanel/${prevPage}`}>Back</Link>
        </button>
      </div>
      <div className={`flex justify-center`}>
        {action === 'addCategory' ? (
          <form
            onSubmit={handleSubmitCategory}
            className={`w-2/3 grid text-l-secondary dark:text-d-secondary`}
          >
            <input
              type="text"
              value={categoryName}
              onChange={e => setCategoryName(e.target.value)}
              required
              className="w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Category Name"
            />
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none`}
            >
              {isLoading ? 'Adding...' : 'Add Category'}
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleSubmitProduct}
            className={`w-2/3 grid text-l-secondary dark:text-d-secondary `}
          >
            <label
              htmlFor="title"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Title"
            />

            {/* Description Textarea */}
            <label
              htmlFor="description"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Description"
            ></textarea>

            {/* Size Description Input */}
            <label
              htmlFor="sizeDescription"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Size Description URL
            </label>
            <input
              type="text"
              id="sizeDescription"
              value={sizeDescription}
              onChange={e => setSizeDescription(e.target.value)}
              required
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter the sizeDescription URL"
            />

            {/* Returnable Radio Buttons */}
            <label className="block text-sm font-medium text-l-secondary dark:text-d-secondary">
              Returnable
            </label>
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

            {/* Replaceable Radio Buttons */}
            <label className="block text-sm font-medium text-l-secondary dark:text-d-secondary">
              Replaceable
            </label>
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

            {/* Store Name Input */}
            <label
              htmlFor="storeName"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Store Name
            </label>
            <input
              type="text"
              id="storeName"
              value={storeName}
              onChange={e => setStoreName(e.target.value)}
              required
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Store Name"
            />

            {/* Tags Input */}
            <label
              htmlFor="newTag"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Add Tag
            </label>
            <input
              type="text"
              id="newTag"
              value={newTag}
              onChange={e => setNewTag(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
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

            {/* Items Input */}
            <label
              htmlFor="newItemSize"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Item Size
            </label>
            <input
              type="text"
              id="newItemSize"
              value={newItemSize}
              onChange={e => setNewItemSize(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Size"
            />

            <label
              htmlFor="newItemPrice"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Item Price
            </label>
            <input
              type="number"
              id="newItemPrice"
              value={newItemPrice}
              onChange={e => setNewItemPrice(parseFloat(e.target.value))}
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Price"
            />

            <label
              htmlFor="newItemQuantity"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Item Quantity
            </label>
            <input
              type="number"
              id="newItemQuantity"
              value={newItemQuantity}
              onChange={e => setNewItemQuantity(parseInt(e.target.value))}
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Quantity"
            />

            <label
              htmlFor="newItemColor"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Item Color (Optional)
            </label>
            <input
              type="text"
              id="newItemColor"
              value={newItemColor}
              onChange={e => setNewItemColor(e.target.value)}
              className="bg-l-sbg dark:bg-d-sbg w-full px-4 py-2 my-1 border rounded-md focus:outline-none"
              placeholder="Enter Color"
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
                  <span>
                    Size: {item.size}, Price: ${item.price}, Quantity:{' '}
                    {item.quantity}
                    {item.color && `, Color: ${item.color}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            {/* Categories Select */}
            <label
              htmlFor="categories"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Categories
            </label>
            <select
              id="categories"
              className={`bg-l-sbg dark:bg-d-sbg text-l-secondary dark:text-d-secondary px-4 py-2 my-2 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus`}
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

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none`}
            >
              {isLoading ? 'Adding...' : 'Add Product'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
