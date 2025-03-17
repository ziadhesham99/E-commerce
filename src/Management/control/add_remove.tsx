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
  const action = searchParams.get('action');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const prevPage = action === 'addCategory' ? 'categories' : 'products';

  const showAlert = (name: string) => {
    window.alert(`Successfully added ${name}!`);
  };

  const handleSubmitCategory = e => {
    e.preventDefault();
    setIsLoading(true);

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

    const phaseOneData = {
      title: title,
      description: description,
      returnable: returnable,
      replaceable: replaceable,
      tags: tags,
      categories: categoriesArray,
      sizeDescription: sizeDescription,
    };

    const fetchProducts = async () => {
      try {
        const res = await makeApiCall({
          method: 'POST',
          url: '/products',
          auth: true,
          data: phaseOneData,
        });

        const productId = res?.id;
        if (!productId) {
          throw new Error('No product ID returned from Phase One.');
        }

        const phaseTwoData = {
          items: items,
        };

        await makeApiCall({
          method: 'POST',
          url: `/products/${productId}/items`,
          auth: true,
          data: phaseTwoData,
        });

        showAlert(title);
        setIsLoading(false);
        navigate(`/adminPanel/addImage?id=${productId}`);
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
    if (
      newItemSize.trim() !== '' &&
      newItemPrice > 0 &&
      newItemQuantity > 0 &&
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

  // const handleCategoryChange = (category: string) => {
  //   if (categoriesArray.includes(category)) {
  //     setCategoriesArray(categoriesArray.filter(item => item !== category));
  //   } else {
  //     setCategoriesArray([...categoriesArray, category]);
  //   }
  // };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className={'p-1'}>
      <Link
        className=" bg-l-btn hover:bg-l-btnHover rounded-md p-2 dark:bg-d-btn dark:hover:bg-d-btnHover"
        to={`/adminPanel/${prevPage}`}
      >
        Back
      </Link>

      <div className="flex justify-center">
        {action === 'addCategory' ? (
          <form
            onSubmit={handleSubmitCategory}
            className="w-2/3 grid text-l-secondary dark:text-d-secondary"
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
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none"
            >
              {isLoading ? 'Adding...' : 'Add Category'}
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleSubmitProduct}
            className="w-2/3 grid text-l-secondary dark:text-d-secondary"
          >
            {/* Title */}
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

            {/* Size Description */}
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
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none"
            >
              {isLoading ? 'Adding...' : 'Add Product'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
